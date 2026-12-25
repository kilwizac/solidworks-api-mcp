---
type: method
interface: IPartDoc
member: ImportDiagnosis
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [core, file-io, parts, ui]
---

# IPartDoc.ImportDiagnosis

Diagnoses and repairs any gaps or bad faces on imported features.

## Signature

```csharp
System.Int32 ImportDiagnosis(System.Boolean CloseAllGaps, System.Boolean RemoveFaces, System.Boolean FixFaces, System.Int32 Options)
```

## Parameters

- `CloseAllGaps` (System.Boolean): True to repair any gaps, false to not
- `RemoveFaces` (System.Boolean): True to remove any bad faces and create gaps in the feature, false to not
- `FixFaces` (System.Boolean): True to fix the bad faces, false to not
- `Options` (System.Int32): Not used

## Return Value

>= 0 if import diagnosis is successful, -1 if an error occurred

## Remarks

Use this method for an imported solid body that has rebuild errors or for an imported surface that did not knit into a solid body.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Import STEP File (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Import_STEP_File_Example_CSharp.htm)
- [Import STEP File (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Import_STEP_File_Example_VBNET.htm)
- [Import STEP File (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Import_STEP_File_Example_VB.htm)

## See Also

- `IPartDoc.ImportDiagnosisGapCloser`
- `IBody2.Diagnose`
- `IDiagnoseResult`
