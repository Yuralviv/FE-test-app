import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material'
import { DEVICE_TABLE_COLUMNS } from '../../constants/deviceTableColumns'
import DevicesTableRow from './DevicesTableRow'

export default function DevicesTable({ devices, onDetailsClick }) {
  const isEmpty = devices.length === 0
  const columnCount = DEVICE_TABLE_COLUMNS.length + 1

  return (
    <TableContainer
      component={Paper}
      sx={{
        width: '100%',
        '& .MuiTableCell-head': { fontWeight: 600 },
        '& .MuiTableCell-body': { height: 72 },
      }}
    >
      <Table>
        <TableHead>
          <TableRow>
            {DEVICE_TABLE_COLUMNS.map((column) => (
              <TableCell key={column.id} align="center">
                {column.label}
              </TableCell>
            ))}
            <TableCell align="center">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {isEmpty ? (
            <TableRow>
              <TableCell colSpan={columnCount} align="center">
                No devices found
              </TableCell>
            </TableRow>
          ) : (
            devices.map((device) => (
              <DevicesTableRow
                key={device.id}
                device={device}
                onDetailsClick={onDetailsClick}
              />
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
