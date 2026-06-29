import { Button, TableCell, TableRow } from '@mui/material'
import { DEVICE_TABLE_COLUMNS } from '../../constants/deviceTableColumns'

export default function DevicesTableRow({ device, onDetailsClick }) {
  return (
    <TableRow hover>
      {DEVICE_TABLE_COLUMNS.map((column) => (
        <TableCell key={column.id} align="center">
          {device[column.id]}
        </TableCell>
      ))}
      <TableCell align="center">
        <Button variant="outlined" size="small" onClick={() => onDetailsClick(device)}>
          Details
        </Button>
      </TableCell>
    </TableRow>
  )
}
