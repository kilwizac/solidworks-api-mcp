---
type: event
interface: DDrawingDocEvents_ModifyTableNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [drawings]
---

# DDrawingDocEvents_ModifyTableNotifyEventHandler

Notifies your program when a table has been modified in a drawing.

## Signature

```csharp
public delegate System.Int32 DDrawingDocEvents_ModifyTableNotifyEventHandler(TableAnnotation TableAnnotation, System.Int32 TableType, System.Int32 reason, System.Int32 RowInfo, System.Int32 ColumnInfo, System.String DataInfo)
```

## Parameters

- `TableAnnotation` (TableAnnotation): ITableAnnotation
- `TableType` (System.Int32): Type of table as defined in swTableAnnotationType_e
- `reason` (System.Int32): Reason as defined in swModifyTableNotifyReason_e
- `RowInfo` (System.Int32): Index of modified row
- `ColumnInfo` (System.Int32): Index of modified column
- `DataInfo` (System.String): Modified string

## Remarks

If developing a C++ application, use swDrawingModifyTableNotify to register for this notification.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Fire Notification When Changing a Table in a Drawing Document (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Changing_a_Table_in_a_Drawing_Document_Example_CSharp.htm)
- [Fire Notification When Changing a Table in a Drawing Document (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Changing_a_Table_in_a_Drawing_Document_Example_VBNET.htm)
- [Fire Notification When Changing a Table in a Drawing Document (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Changing_a_Table_in_a_Drawing_Document_Example_VB.htm)
