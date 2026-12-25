---
type: event
interface: DPartDocEvents_InsertTableNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [parts]
---

# DPartDocEvents_InsertTableNotifyEventHandler

Notifies your program when a table has been inserted in a part.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_InsertTableNotifyEventHandler(TableAnnotation TableAnnotation, System.Int32 TableType, System.String TemplatePath)
```

## Parameters

- `TableAnnotation` (TableAnnotation): ITableAnnotation
- `TableType` (System.Int32): Type of table as defined in swTableAnnotationType_e
- `TemplatePath` (System.String): Full path of template used to create this table

## Remarks

If developing a C++ application, use swPartInsertTableNotify to register for this notification.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Fire Notification When Inserting a Table in a Part Document (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Inserting_a_Table_in_a_Part_Document_Example_CSharp.htm)
- [Fire Notification When Inserting a Table in a Part Document (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Inserting_a_Table_in_a_Part_Document_Example_VBNET.htm)
- [Fire Notification When Inserting a Table in a Part Document (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Inserting_a_Table_in_a_Part_Document_Example_VB.htm)
