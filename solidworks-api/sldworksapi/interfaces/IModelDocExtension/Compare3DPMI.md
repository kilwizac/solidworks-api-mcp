---
type: method
interface: IModelDocExtension
member: Compare3DPMI
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [core, ui]
---

# IModelDocExtension.Compare3DPMI

Compare DimXpert annotations, reference dimensions, and other annotations between different versions of the same part document.

## Signature

```csharp
System.Boolean Compare3DPMI(System.String ReferenceDocument, System.String ModifiedDocument, System.String ReportName, System.String ReportFolderPath, System.Int32 ReportSaveOptions)
```

## Parameters

- `ReferenceDocument` (System.String): Path and file name of the open part document
- `ModifiedDocument` (System.String): Path and file name of a different and open version of ReferenceDocument
- `ReportName` (System.String): Name for the report and name of the folder to which to save the report and bitmap image files
- `ReportFolderPath` (System.String): Path to the folder specified in ReportName in which to save the report and bitmap image files
- `ReportSaveOptions` (System.Int32): Save options for the report as defined in sw3DPMISaveOptions_e

## Return Value

True if the method executed, false if not

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Compare DimXpert Annotations in Different Versions of Same Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Compare_DimXpert_Annotations_in_Different_Versions_of_Same_Part_Example_CSharp.htm)
- [Compare DimXpert Annotations in Different Versions of Same Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Compare_DimXpert_Annotations_in_Different_Versions_of_Same_Part_Example_VBNET.htm)
- [Compare DimXpert Annotations in Different Versions of Same Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Compare_DimXpert_Annotations_in_Different_Versions_of_Same_Part_Example_VB.htm)
