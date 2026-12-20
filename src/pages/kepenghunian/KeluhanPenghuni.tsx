import { useState, useMemo } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { ServiceRecordPrint } from "@/components/shared/ServiceRecordPrint";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useKeluhan, useCreateKeluhan, useUpdateKeluhanStatus, useDeleteKeluhan, type Keluhan } from "@/hooks/useKeluhan";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { PermissionButton } from "@/components/ui/permission-button";
import { LoginPromptButton } from "@/components/shared/LoginPromptButton";
import { DataFilterBar, DateFilterType, filterByDate } from "@/components/shared/DataFilterBar";
import { TablePagination, usePagination } from "@/components/shared/TablePagination";
import { usePermissions } from "@/hooks/usePermissions";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { MessageSquareWarning, Plus, Loader2, ArrowLeft, Download, Trash2, Pencil } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { exportToExcel, keluhanExportColumns } from "@/lib/exportExcel";
import { PhotoUpload } from "@/components/shared/PhotoUpload";
import { PhotoCell } from "@/components/shared/PhotoActions";
import { useFileUpload } from "@/hooks/useFileUpload";
import { ImportExcelDialog, ImportColumn } from "@/components/shared/ImportExcelDialog";
import { supabase } from "@/integrations/supabase/client";
import { parseImportTimestamp } from "@/lib/parseImportTimestamp";

const keluhanImportColumns: ImportColumn[] = [
  { header: "Timestamp", key: "created_at", example: "2024-05-15 10:30:00" },
  { header: "Unit", key: "unit_number", required: true, example: "TA0520", aliases: ["No Unit", "Nomor Unit", "Tower & Unit"] },
  { header: "Nama Penghuni", key: "penghuni_name", required: true, example: "Budi Santoso", aliases: ["Penghuni", "Nama", "Nama Pelapor"] },
  { header: "Telepon", key: "phone", example: "08123456789", aliases: ["No Telepon", "No HP", "Nomor Telepon", "Phone"] },
  { header: "Subjek", key: "subject", required: true, example: "AC bocor", aliases: ["Judul", "Perihal", "Subject"] },
  { header: "Deskripsi", key: "description", example: "Air menetes dari unit AC", aliases: ["Keluhan", "Isi Keluhan", "Keterangan", "Deskripsi Keluhan"] },
];

const statusColors = {
  pending: "bg-warning/20 text-warning border-warning/30",
  proses: "bg-info/20 text-info border-info/30",
  selesai: "bg-success/20 text-success border-success/30",
};

export default function KeluhanPenghuni() {
  const navigate = useNavigate();
  const { getFeaturePermission, isAuthenticated, isAdmin, isSuperAdmin } = usePermissions();
  const permission = getFeaturePermission("keluhan");
  const { data: keluhan, isLoading, isError, refetch } = useKeluhan();
  const createMutation = useCreateKeluhan();
  const updateStatusMutation = useUpdateKeluhanStatus();
  const deleteMutation = useDeleteKeluhan();
  const queryClient = useQueryClient();
  const { uploadFile, uploading } = useFileUpload({ folder: "keluhan" });
  const canExport = isAdmin || isSuperAdmin;
  const canDelete = isAdmin || isSuperAdmin;

  const [searchValue, setSearchValue] = useState("");
  const [dateFilter, setDateFilter] = useState<DateFilterType>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
    setCurrentPage(1);
  };

  const handleDateFilterChange = (value: DateFilterType) => {
    setDateFilter(value);
    setCurrentPage(1);
  };

  const filteredData = useMemo(() => {
    if (!keluhan) return [];
    let filtered = filterByDate(keluhan, dateFilter);
    if (searchValue) {
      const search = searchValue.toLowerCase();
      filtered = filtered.filter(
        (k) =>
          k.subject?.toLowerCase().includes(search) ||
          k.description?.toLowerCase().includes(search) ||
          k.penghuni_name?.toLowerCase().includes(search) ||
          k.unit_number?.toLowerCase().includes(search)
      );
    }
    return filtered;
  }, [keluhan, searchValue, dateFilter]);

  const paginatedData = usePagination(filteredData, itemsPerPage, currentPage);

  const handleExport = () => {
    if (!filteredData.length) return;
    const statusMap = { pending: "Pending", proses: "Proses", selesai: "Selesai" };
    const exportData = filteredData.map((k) => ({
      ...k,
      penghuni_name: k.penghuni_name || k.penghuni?.full_name || "-",
      unit_number: k.unit_number || k.units?.unit_number || "-",
      status: statusMap[k.status] || k.status,
      created_at: format(new Date(k.created_at), "dd/MM/yyyy HH:mm"),
    }));
    exportToExcel({
      filename: `Keluhan_Penghuni_${format(new Date(), "yyyy-MM-dd")}`,
      sheetName: "Keluhan Penghuni",
      data: exportData,
      columns: keluhanExportColumns,
      service: true,
      
    });
  };

  const [isOpen, setIsOpen] = useState(false);
  const [selectedKeluhan, setSelectedKeluhan] = useState<string | null>(null);
  const [newStatus, setNewStatus] = useState<"pending" | "proses" | "selesai">("pending");
  const [response, setResponse] = useState("");

  // Edit dialog state (admin only)
  const canEdit = isAdmin || isSuperAdmin;
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({
    created_at: "",
    penghuni_name: "",
    unit_number: "",
    phone: "",
    subject: "",
    description: "",
    photo_url: "",
  });
  const [editMediaFile, setEditMediaFile] = useState<File | null>(null);
  const [editSaving, setEditSaving] = useState(false);

  const openEdit = (k: Keluhan) => {
    setEditingId(k.id);
    setEditForm({
      created_at: format(new Date(k.created_at), "yyyy-MM-dd'T'HH:mm"),
      penghuni_name: k.penghuni_name || k.penghuni?.full_name || "",
      unit_number: k.unit_number || k.units?.unit_number || "",
      phone: k.phone || "",
      subject: k.subject || "",
      description: k.description || "",
      photo_url: k.photo_url || "",
    });
    setEditMediaFile(null);
  };

  const handleSaveEdit = async () => {
    if (!editingId) return;
    setEditSaving(true);
    try {
      let photo_url = editForm.photo_url || null;
      if (editMediaFile) {
        const path = await uploadFile(editMediaFile);
        if (path) photo_url = path;
      }
      const { error } = await supabase
        .from("keluhan")
        .update({
          created_at: new Date(editForm.created_at).toISOString(),
          penghuni_name: editForm.penghuni_name || null,
          unit_number: editForm.unit_number || null,
          phone: editForm.phone || null,
          subject: editForm.subject,
          description: editForm.description || "-",
          photo_url,
        })
        .eq("id", editingId);
      if (error) throw error;
      toast.success("Keluhan berhasil diperbarui");
      setEditingId(null);
      queryClient.invalidateQueries({ queryKey: ["keluhan"] });
    } catch (e: unknown) {
      toast.error("Gagal menyimpan: " + (e instanceof Error ? e.message : "Terjadi kesalahan"));
    } finally {
      setEditSaving(false);
    }
  };

  const [form, setForm] = useState({
    penghuni_name: "",
    unit_number: "",
    phone: "",
    keluhan: "",
    media_file: null as File | null,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    let photoUrl: string | undefined;
    if (form.media_file) {
      const path = await uploadFile(form.media_file);
      if (path) photoUrl = path;
    }
    
    await createMutation.mutateAsync({
      subject: `Keluhan dari ${form.penghuni_name}`,
      description: form.keluhan,
      penghuni_name: form.penghuni_name,
      unit_number: form.unit_number,
      phone: form.phone,
      photo_url: photoUrl,
    });
    setIsOpen(false);
    setForm({ penghuni_name: "", unit_number: "", phone: "", keluhan: "", media_file: null });
  };

  const handleUpdateStatus = async () => {
    if (selectedKeluhan) {
      await updateStatusMutation.mutateAsync({
        id: selectedKeluhan,
        status: newStatus,
        response: response || undefined,
      });
      setSelectedKeluhan(null);
      setResponse("");
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/?section=kepenghunian")}
              className="rounded-full"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="p-3 bg-warning/10 rounded-xl">
              <MessageSquareWarning className="w-6 h-6 text-warning" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Keluhan Penghuni</h1>
              <p className="text-muted-foreground">Kelola keluhan dan tanggapi penghuni</p>
            </div>
          </div>

          {!isAuthenticated ? (
            <LoginPromptButton />
          ) : (
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <PermissionButton
                  hasPermission={permission.canCreate}
                  tooltip={permission.tooltip}
                  category="blue"
                  className="ring-2 ring-user-blue"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Input Keluhan
                </PermissionButton>
              </DialogTrigger>
            <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Input Keluhan Baru</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label>Nama Penghuni <span className="text-destructive">*</span></Label>
                  <Input
                    value={form.penghuni_name}
                    onChange={(e) => setForm({ ...form, penghuni_name: e.target.value })}
                    placeholder="Masukkan nama penghuni"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Alamat Tower & Unit <span className="text-destructive">*</span></Label>
                  <Input
                    value={form.unit_number}
                    onChange={(e) => setForm({ ...form, unit_number: e.target.value })}
                    placeholder="Contoh: A0520, B1205"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Nomor Telepon <span className="text-destructive">*</span></Label>
                  <Input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="08xxxxxxxxxx"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Keluhan <span className="text-destructive">*</span></Label>
                  <Textarea
                    value={form.keluhan}
                    onChange={(e) => setForm({ ...form, keluhan: e.target.value })}
                    placeholder="Jelaskan detail keluhan..."
                    rows={4}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Lampiran Foto/Video (Opsional)</Label>
                  <PhotoUpload
                    label="Upload Foto/Video"
                    value={form.media_file}
                    onChange={(file) => setForm({ ...form, media_file: file })}
                    accept="image/*,video/*"
                  />
                </div>

                <Button type="submit" className="w-full" disabled={createMutation.isPending || uploading}>
                  {(createMutation.isPending || uploading) ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                  Simpan
                </Button>
              </form>
            </DialogContent>
          </Dialog>
          )}
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Daftar Keluhan</CardTitle>
            <div className="flex gap-2">
              {canExport && (
                <ImportExcelDialog
                  title="Keluhan"
                  templateFilename="Keluhan_Penghuni"
                  columns={keluhanImportColumns}
                  onImport={async (rows) => {
                    let success = 0, failed = 0;
                    const errors: string[] = [];
                    for (const [i, r] of rows.entries()) {
                      try {
                        const created = await createMutation.mutateAsync({
                          subject: r.subject,
                          description: r.description || "-",
                          penghuni_name: r.penghuni_name,
                          unit_number: r.unit_number,
                          phone: r.phone,
                        });
                        const ts = parseImportTimestamp(r.created_at);
                        if (ts && created?.id) {
                          await supabase.from("keluhan").update({ created_at: ts }).eq("id", created.id);
                        }
                        success++;
                      } catch (e: unknown) {
                        failed++;
                        errors.push(`Baris ${i + 2}: ${e instanceof Error ? e.message : "Terjadi kesalahan"}`);
                      }
                    }
                    return { success, failed, errors };
                  }}
                />
              )}
              {canExport && filteredData.length > 0 && (
                <Button variant="outline" size="sm" onClick={handleExport}>
                  <Download className="w-4 h-4 mr-2" />
                  Export Excel
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <DataFilterBar
              searchValue={searchValue}
              onSearchChange={handleSearchChange}
              dateFilter={dateFilter}
              onDateFilterChange={handleDateFilterChange}
              searchPlaceholder="Cari keluhan, nama, unit..."
            />
            {isError && (
              <div className="mb-4 flex items-center justify-between gap-3 rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive">
                <span>Data belum dapat dimuat. Silakan coba kembali.</span>
                <Button variant="outline" size="sm" onClick={() => refetch()}>
                  Muat Ulang
                </Button>
              </div>
            )}
            {isLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            ) : (
              <>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tanggal</TableHead>
                      <TableHead>Penghuni</TableHead>
                      <TableHead>Unit</TableHead>
                      <TableHead>Subjek</TableHead>
                      <TableHead>Telepon</TableHead>
                      <TableHead>Foto</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedData.map((k) => (
                      <TableRow key={k.id}>
                        <TableCell>{format(new Date(k.created_at), "dd/MM/yyyy")}</TableCell>
                        <TableCell>{k.penghuni_name || k.penghuni?.full_name || "-"}</TableCell>
                        <TableCell>{k.unit_number || k.units?.unit_number || "-"}</TableCell>
                        <TableCell className="max-w-[320px]">
                          <div className="space-y-1">
                            <p className="font-medium whitespace-normal break-words line-clamp-2">{k.subject}</p>
                            <p className="text-sm text-muted-foreground whitespace-normal break-words line-clamp-3">{k.description}</p>
                          </div>
                        </TableCell>
                        <TableCell className="whitespace-nowrap font-mono text-sm">{k.phone || "-"}</TableCell>
                        <TableCell>
                          <PhotoCell
                            photos={[
                              { url: k.photo_url, label: "Foto/Video" },
                            ]}
                            showThumbnail
                          />
                        </TableCell>
                        <TableCell>
                          <Badge className={statusColors[k.status]}>
                            {k.status === "pending" ? "Pending" : k.status === "proses" ? "Proses" : "Selesai"}
                          </Badge>
                        </TableCell>
                        <TableCell className="space-x-2">
                          <ServiceRecordPrint service="complaint" record={k} />
                          <Dialog open={selectedKeluhan === k.id} onOpenChange={(open) => !open && setSelectedKeluhan(null)}>
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => {
                                  setSelectedKeluhan(k.id);
                                  setNewStatus(k.status);
                                  setResponse(k.response || "");
                                }}
                              >
                                Update Status
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Update Status Keluhan</DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="space-y-2">
                                  <Label>Status</Label>
                                  <Select value={newStatus} onValueChange={(v) => setNewStatus(v as "pending" | "proses" | "selesai")}>
                                    <SelectTrigger>
                                      <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                      <SelectItem value="pending">Pending</SelectItem>
                                      <SelectItem value="proses">Proses</SelectItem>
                                      <SelectItem value="selesai">Selesai</SelectItem>
                                    </SelectContent>
                                  </Select>
                                </div>
                                <div className="space-y-2">
                                  <Label>Respons/Catatan</Label>
                                  <Textarea
                                    value={response}
                                    onChange={(e) => setResponse(e.target.value)}
                                    placeholder="Tambahkan respons atau catatan..."
                                    rows={3}
                                  />
                                </div>
                                <Button onClick={handleUpdateStatus} disabled={updateStatusMutation.isPending} className="w-full">
                                  {updateStatusMutation.isPending ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                                  Simpan
                                </Button>
                              </div>
                            </DialogContent>
                          </Dialog>
                          {canEdit && (
                            <Button variant="outline" size="sm" onClick={() => openEdit(k)}>
                              <Pencil className="w-4 h-4" />
                            </Button>
                          )}
                          {canDelete && (
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button variant="destructive" size="sm">
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent>
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Hapus Data Keluhan?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    Data keluhan ini akan dihapus permanen dan tidak dapat dikembalikan.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel>Batal</AlertDialogCancel>
                                  <AlertDialogAction
                                    onClick={() => deleteMutation.mutate(k.id)}
                                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                  >
                                    {deleteMutation.isPending ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                                    Hapus
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                    {filteredData.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                          {searchValue || dateFilter !== "all" ? "Tidak ada data yang sesuai filter" : "Belum ada keluhan"}
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
                <TablePagination
                  currentPage={currentPage}
                  totalItems={filteredData.length}
                  itemsPerPage={itemsPerPage}
                  onPageChange={setCurrentPage}
                  onItemsPerPageChange={setItemsPerPage}
                />
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Edit Dialog (Admin only) */}
      <Dialog open={!!editingId} onOpenChange={(open) => !open && setEditingId(null)}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Keluhan</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Tanggal dan Waktu Keluhan</Label>
              <Input
                type="datetime-local"
                value={editForm.created_at}
                onChange={(e) => setEditForm({ ...editForm, created_at: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Nama Penghuni</Label>
              <Input
                value={editForm.penghuni_name}
                onChange={(e) => setEditForm({ ...editForm, penghuni_name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Nomor Unit</Label>
              <Input
                value={editForm.unit_number}
                onChange={(e) => setEditForm({ ...editForm, unit_number: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Nomor Telepon</Label>
              <Input
                value={editForm.phone}
                onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Subjek</Label>
              <Input
                value={editForm.subject}
                onChange={(e) => setEditForm({ ...editForm, subject: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Deskripsi</Label>
              <Textarea
                value={editForm.description}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                rows={4}
              />
            </div>
            <div className="space-y-2">
              <Label>Foto / Video</Label>
              {editForm.photo_url && !editMediaFile && (
                <p className="text-xs text-muted-foreground truncate">Saat ini: {editForm.photo_url.split("/").pop()}</p>
              )}
              <PhotoUpload
                label="Upload Foto/Video Baru"
                value={editMediaFile}
                onChange={(file) => setEditMediaFile(file)}
                accept="image/*,video/*"
              />
              {editForm.photo_url && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setEditForm({ ...editForm, photo_url: "" })}
                >
                  Hapus media saat ini
                </Button>
              )}
            </div>
            <Button onClick={handleSaveEdit} disabled={editSaving || uploading} className="w-full">
              {(editSaving || uploading) ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              Simpan Perubahan
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
