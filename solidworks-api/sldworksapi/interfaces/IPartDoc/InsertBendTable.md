---
type: method
interface: IPartDoc
member: InsertBendTable
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [core, parts, ui]
---

# IPartDoc.InsertBendTable

Creates a bend table annotation for the flat pattern of this sheet metal part.

## Signature

```csharp
System.Object InsertBendTable(System.Double X, System.Double Y, System.String StartValue, System.String TableTemplate)
```

## Parameters

- `X` (System.Double): X-coordinate for placement of the bend table
- `Y` (System.Double): Y-coordinate for placement of the bend table
- `StartValue` (System.String): Starting datum tag; a value from A to Z for letter tags; a positive integer for number tags
- `TableTemplate` (System.String): Full pathname of the template (e.g., install_dir\lang\language\bendtable-standard.sldbndtbt)

## Return Value

IBendTableAnnotation

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

- [Example on the help page of IPartDoc.InsertBendTable](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPartDoc~InsertBendTable.html)

## See Also

- `IBendTable`
- `IView.InsertBendTable`
