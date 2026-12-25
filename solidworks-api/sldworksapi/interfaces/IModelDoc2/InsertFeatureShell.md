---
type: method
interface: IModelDoc2
member: InsertFeatureShell
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, features, ui]
---

# IModelDoc2.InsertFeatureShell

Creates a shell feature.

## Signature

```csharp
void InsertFeatureShell(System.Double Thickness, System.Boolean Outward)
```

## Parameters

- `Thickness` (System.Double): Shell thickness in meters
- `Outward` (System.Boolean): True for outside, false for inside

## Remarks

Before calling this method, select faces to remove to create the shell using IModelDocExtension::SelectByID2 with Marks of 1. See the SOLIDWORKS Help for information about what entities are valid for selection.

To make a multi-thickness shell, use this method with IModelDoc2::InsertFeatureShellAddThickness.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Shell Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Shell_Feature_Data_Example_VB.htm)
- [Create Shell Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Shell_Feature_Example_VBNET.htm)
- [Create Shell Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Shell_Feature_Example_CSharp.htm)

## See Also

- `IShellFeatureData`
