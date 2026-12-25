---
type: method
interface: IModelDocExtension
member: InsertGeneralToleranceTableAnnotation
returns: GeneralToleranceTableAnnotation
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [core, dimensions, ui]
---

# IModelDocExtension.InsertGeneralToleranceTableAnnotation

Inserts a general tolerance table annotation in this model document.

## Signature

```csharp
GeneralToleranceTableAnnotation InsertGeneralToleranceTableAnnotation(System.String TemplateName, System.Int32 X, System.Int32 Y)
```

## Parameters

- `TemplateName` (System.String): Path and file name of the table template to use (see Remarks)
- `X` (System.Int32): X coordinate of this table annotation
- `Y` (System.Int32): Y coordinate of this table annotation

## Return Value

IGeneralToleranceTableAnnotation

## Remarks

Specify TemplateName with install_dir\lang\lang\bom-standard.sldbomtbt.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Insert General Tolerance Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_General_Tolerance_Table_Example_VB.htm)
- [Insert General Tolerance Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_General_Tolerance_Table_Example_VBNET.htm)
- [Insert General Tolerance Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_General_Tolerance_Table_Example_CSharp.htm)

## See Also

- `IGeneralToleranceTableFeature`
