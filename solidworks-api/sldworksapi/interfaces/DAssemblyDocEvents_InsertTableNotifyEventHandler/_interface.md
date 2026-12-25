---
type: event
interface: DAssemblyDocEvents_InsertTableNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [assemblies]
---

# DAssemblyDocEvents_InsertTableNotifyEventHandler

Notifies your program when a table has been inserted in an assembly.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_InsertTableNotifyEventHandler(TableAnnotation TableAnnotation, System.String TableType, System.String TemplatePath)
```

## Parameters

- `TableAnnotation` (TableAnnotation): ITableAnnotation
- `TableType` (System.String): Type of table as defined in swTableAnnotationType_e
- `TemplatePath` (System.String): Full path of template used to create this table

## Remarks

If developing a C++ application, use swAssemblyInsertTableNotify to register for this notification.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Fire Notification When Inserting a Table in an Assembly Document (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Inserting_a_Table_in_an_Assembly_Document_Example_CSharp.htm)
- [Fire Notification When Inserting a Table in an Assembly Document (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Inserting_a_Table_in_an_Assembly_Document_Example_VBNET.htm)
- [Fire Notification When Inserting a Table in an Assembly Document (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Notification_When_Inserting_a_Table_in_an_Assembly_Document_Example_VB.htm)
