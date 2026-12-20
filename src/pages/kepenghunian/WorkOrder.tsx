import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import { ServiceRecordPrint } from "@/components/shared/ServiceRecordPrint";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Plus, Loader2, Trash2, Edit, Download } from "lucide-react";
import { DataFilterBar, DateFilterType, filterByDate } from "@/components/shared/DataFilterBar";
import { TablePagination, usePagination } from "@/components/shared/TablePagination";
import { LoginPromptButton } from "@/components/shared/LoginPromptButton";
import { useAuth } from "@/contexts/AuthContext";
import { useUnits } from "@/hooks/useUnits";
import {
  useWorkOrders,
  useCreateWorkOrder,
  useUpdateWorkOrderStatus,
  useDeleteWorkOrder,
  WorkOrder as WorkOrderType,
} from "@/hooks/useWorkOrders";
import { exportToExcel } from "@/lib/exportExcel";
import { ImportExcelDialog, ImportColumn } from "@/components/shared/ImportExcelDialog";
import { supabase } from "@/integrations/supabase/client";
import { parseImportTimestamp } from "@/lib/parseImportTimestamp";

const workOrderImportColumns: ImportColumn[] = [
  { header: "Timestamp", key: "created_at", example: "2024-05-15 10:30:00" },
  { header: "Unit", key: "unit_number", required: true, example: "TA0520" },
  { header: "Judul", key: "title", required: true, example: "Perbaikan AC" },
  { header: "Deskripsi", key: "description", example: "AC tidak dingin" },
  { header: "Prioritas (low/medium/high)", key: "priority", example: "medium" },
];

const statusColors = {
  pending: "bg-warning/20 text-warning border-warning/30",
  in_progress: "bg-info/20 text-info border-info/30",
  completed: "bg-success/20 text-success border-success/30",
};

const statusLabels = {
  pending: "Pending",
  in_progress: "In Progress",
  completed: "Selesai",
};

const priorityColors = {
  low: "bg-muted text-muted-foreground",
  medium: "bg-warning/20 text-warning",
  high: "bg-destructive/20 text-destructive",
};

const workOrderExportColumns = [
  { header: "Tanggal", key: "created_at", width: 18 },
  { header: "Unit", key: "unit_number", width: 12 },
  { header: "Judul", key: "title", width: 25 },
  { header: "Deskripsi", key: "description", width: 35 },
  { header: "Prioritas", key: "priority", width: 12 },
  { header: "Status", key: "status", width: 15 },
  { header: "Tanggal Selesai", key: "completed_at", width: 18 },
];

export default function WorkOrder() {
  const navigate = useNavigate();
  const { user, isStaff } = useAuth();
  const { data: workOrders, isLoading, isError: loadError, refetch: reloadData } = useWorkOrders();
  const { units } = useUnits();
  const createWorkOrder = useCreateWorkOrder();
  const updateStatus = useUpdateWorkOrderStatus();
  const deleteWorkOrder = useDeleteWorkOrder();

  const [isOpen, setIsOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [newStatus, setNewStatus] = useState<"pending" | "in_progress" | "completed">("pending");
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

  const [form, setForm] = useState({
    title: "",
    description: "",
    unit_number: "",
    priority: "medium",
  });

  const filteredData = useMemo(() => {
    if (!workOrders) return [];

    // Apply date filter
    const dateFiltered = filterByDate(workOrders as (WorkOrderType & { created_at: string })[], dateFilter);

    // Apply search filter
    return dateFiltered.filter((order) => {
      const matchSearch =
        order.title.toLowerCase().includes(searchValue.toLowerCase()) ||
        order.units?.unit_number?.toLowerCase().includes(searchValue.toLowerCase()) ||
        order.unit_number?.toLowerCase().includes(searchValue.toLowerCase()) ||
        order.description?.toLowerCase().includes(searchValue.toLowerCase());

      return matchSearch;
    });
  }, [workOrders, searchValue, dateFilter]);

  const paginatedData = usePagination(filteredData, itemsPerPage, currentPage);

  const handleExport = () => {
    const exportData = filteredData.map((order) => ({
      ...order,
      penghuni_name: order.keluhan?.penghuni_name || "",
      phone: (order.keluhan as any)?.phone || "",
      created_at: order.created_at
        ? new Date(order.created_at).toLocaleDateString("id-ID")
        : "-",
      unit_number: order.unit_number || order.units?.unit_number || "-",
      title: order.title,
      description: order.description || "-",
      priority: order.priority || "medium",
      status: statusLabels[order.status],
      completed_at: order.completed_at
        ? new Date(order.completed_at).toLocaleDateString("id-ID")
        : "-",
    }));

    exportToExcel({
      filename: "work-orders",
      sheetName: "Work Orders",
      data: exportData,
      columns: workOrderExportColumns,
      service: true,
    });
  };

  const handleSubmit = async () => {
    if (!form.title) {
      return;
    }

    await createWorkOrder.mutateAsync({
      title: form.title,
      description: form.description || undefined,
      unit_number: form.unit_number || undefined,
      priority: form.priority,
    });

    setForm({ title: "", description: "", unit_number: "", priority: "medium" });
    setIsOpen(false);
  };

  const handleUpdateStatus = async () => {
    if (!selectedOrder) return;

    await updateStatus.mutateAsync({
      id: selectedOrder,
      status: newStatus,
    });

    setSelectedOrder(null);
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {loadError && <div role="status" className="rounded-lg border p-4 text-sm">
          Data belum berhasil dimuat. Ini bukan berarti data terhapus.{' '}
          <button className="text-primary underline" onClick={() => reloadData()}>Muat Ulang Data</button>
        </div>}
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/")}
              className="rounded-lg"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Work Order</h1>
              <p className="text-muted-foreground">
                Kelola work order dan perawatan
              </p>
            </div>
          </div>

          {!user ? (
            <LoginPromptButton />
          ) : isStaff ? (
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="w-4 h-4" />
                  Buat Work Order
                </Button>
              </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Buat Work Order Baru</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label>Judul Work Order *</Label>
                      <Input
                        value={form.title}
                        onChange={(e) =>
                          setForm({ ...form, title: e.target.value })
                        }
                        placeholder="Masukkan judul work order"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Deskripsi</Label>
                      <Textarea
                        value={form.description}
                        onChange={(e) =>
                          setForm({ ...form, description: e.target.value })
                        }
                        placeholder="Deskripsi pekerjaan"
                        rows={3}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Unit (Opsional)</Label>
                      <Input
                        value={form.unit_number}
                        onChange={(e) =>
                          setForm({ ...form, unit_number: e.target.value })
                        }
                        placeholder="Contoh: A0520, B1205"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Prioritas</Label>
                      <Select
                        value={form.priority}
                        onValueChange={(value) =>
                          setForm({ ...form, priority: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih prioritas" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button
                      onClick={handleSubmit}
                      disabled={createWorkOrder.isPending || !form.title}
                      className="w-full"
                    >
                      {createWorkOrder.isPending && (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      )}
                      Simpan
                    </Button>
                  </div>
              </DialogContent>
            </Dialog>
          ) : null}
        </div>

        {/* Data Table */}
        <Card>
          <CardHeader>
            <CardTitle>Daftar Work Order</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
              <DataFilterBar
                searchValue={searchValue}
                onSearchChange={handleSearchChange}
                dateFilter={dateFilter}
                onDateFilterChange={handleDateFilterChange}
                searchPlaceholder="Cari judul, unit..."
              />
              <div className="flex gap-2">
                <ImportExcelDialog
                  title="Work Order"
                  templateFilename="Work_Order"
                  columns={workOrderImportColumns}
                  onImport={async (rows) => {
                    let success = 0, failed = 0;
                    const errors: string[] = [];
                    for (const [i, r] of rows.entries()) {
                      try {
                        const created = await createWorkOrder.mutateAsync({
                          unit_number: r.unit_number,
                          title: r.title,
                          description: r.description || undefined,
                          priority: r.priority || "medium",
                        });
                        const ts = parseImportTimestamp(r.created_at);
                        if (ts && (created as any)?.id) {
                          await supabase.from("work_orders").update({ created_at: ts }).eq("id", (created as any).id);
                        }
                        success++;
                      } catch (e: any) {
                        failed++;
                        errors.push(`Baris ${i + 2}: ${e.message}`);
                      }
                    }
                    return { success, failed, errors };
                  }}
                />
                <Button variant="outline" onClick={handleExport} className="gap-2">
                  <Download className="w-4 h-4" />
                  Export
                </Button>
              </div>
            </div>

            <div className="rounded-md border overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tanggal</TableHead>
                    <TableHead>Unit</TableHead>
                    <TableHead>Judul</TableHead>
                    <TableHead>Deskripsi</TableHead>
                    <TableHead>Prioritas</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Cetak Formulir</TableHead>
                    {isStaff && <TableHead className="text-right">Aksi</TableHead>}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading ? (
                    <TableRow>
                      <TableCell colSpan={isStaff ? 8 : 7} className="text-center py-8">
                        <Loader2 className="w-6 h-6 animate-spin mx-auto" />
                      </TableCell>
                    </TableRow>
                  ) : filteredData.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={isStaff ? 8 : 7}
                        className="text-center py-8 text-muted-foreground"
                      >
                        Belum ada data work order
                      </TableCell>
                    </TableRow>
                  ) : (
                    paginatedData.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell>
                          {order.created_at
                            ? new Date(order.created_at).toLocaleDateString(
                                "id-ID"
                              )
                            : "-"}
                        </TableCell>
                        <TableCell>{order.unit_number || order.units?.unit_number || "-"}</TableCell>
                        <TableCell className="font-medium">
                          {order.title}
                        </TableCell>
                        <TableCell className="max-w-[200px] truncate">
                          {order.description || "-"}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={
                              priorityColors[
                                order.priority as keyof typeof priorityColors
                              ] || priorityColors.medium
                            }
                          >
                            {order.priority || "medium"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            className={statusColors[order.status]}
                          >
                            {statusLabels[order.status]}
                          </Badge>
                        </TableCell>
                        <TableCell><ServiceRecordPrint service="work-order" record={order} /></TableCell>
                        {isStaff && (
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => {
                                      setSelectedOrder(order.id);
                                      setNewStatus(order.status);
                                    }}
                                  >
                                    <Edit className="w-4 h-4" />
                                  </Button>
                                </DialogTrigger>
                                <DialogContent>
                                  <DialogHeader>
                                    <DialogTitle>Update Status</DialogTitle>
                                  </DialogHeader>
                                  <div className="space-y-4 py-4">
                                    <div className="space-y-2">
                                      <Label>Status</Label>
                                      <Select
                                        value={newStatus}
                                        onValueChange={(value) =>
                                          setNewStatus(
                                            value as
                                              | "pending"
                                              | "in_progress"
                                              | "completed"
                                          )
                                        }
                                      >
                                        <SelectTrigger>
                                          <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="pending">
                                            Pending
                                          </SelectItem>
                                          <SelectItem value="in_progress">
                                            In Progress
                                          </SelectItem>
                                          <SelectItem value="completed">
                                            Selesai
                                          </SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </div>
                                    <Button
                                      onClick={handleUpdateStatus}
                                      disabled={updateStatus.isPending}
                                      className="w-full"
                                    >
                                      {updateStatus.isPending && (
                                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                      )}
                                      Update Status
                                    </Button>
                                  </div>
                                </DialogContent>
                              </Dialog>

                              <AlertDialog>
                                <AlertDialogTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="text-destructive hover:text-destructive"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>
                                      Hapus Work Order
                                    </AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Apakah Anda yakin ingin menghapus work
                                      order ini? Tindakan ini tidak dapat
                                      dibatalkan.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>Batal</AlertDialogCancel>
                                    <AlertDialogAction
                                      onClick={() =>
                                        deleteWorkOrder.mutate(order.id)
                                      }
                                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                    >
                                      Hapus
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </div>
                          </TableCell>
                        )}
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
            <TablePagination
              currentPage={currentPage}
              totalItems={filteredData.length}
              itemsPerPage={itemsPerPage}
              onPageChange={setCurrentPage}
              onItemsPerPageChange={setItemsPerPage}
            />
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}
