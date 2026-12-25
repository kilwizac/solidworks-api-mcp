---
type: method
interface: IAssemblyDoc
member: EditConcentricMate
returns: void
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.EditConcentricMate

Edits a misaligned concentric mate.

## Signature

```csharp
void EditConcentricMate(System.Int32 AlignFromEnum, System.Int32 ConcentricPositionType, System.Boolean ConcentricToleranceCheck, System.Double ConcentricToleranceValue, out System.Int32 ErrorStatus)
```

## Parameters

- `AlignFromEnum` (System.Int32): Type of mate alignment as defined in swMateAlign_e
- `ConcentricPositionType` (System.Int32): Misaligned concentric mate position as defined in swConcentricAlignmentType_e
- `ConcentricToleranceCheck` (System.Boolean): True to override the deviation, false to have SOLIDWORKS calculate the deviation
- `ConcentricToleranceValue` (System.Double): Maximum deviation; valid only when ConcentricToleranceCheck is true
- `ErrorStatus` (System.Int32): Success or error as defined by swAddMateError_e

## Remarks

Select these entities before calling this method:
- Two entities that define the misaligned concentric mate
- Misaligned concentric mate

A parent non-misaligned (i.e., standard) concentric mate must already exist for the selected misaligned concentric mate. If a suitable parent concentric mate does not exist, then the selected misaligned concentric mate changes to a standard concentric mate. You can also change a misaligned concentric mate to a standard concentric mate using IAssemblyDoc::EditMate4.

After calling IAssemblyDoc::EditConcentricMate, call IModelDoc2::EditRebuild3.

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IAssemblyDoc::AddConcentricMateWithTolerance](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAssemblyDoc~AddConcentricMateWithTolerance.html)

## See Also

- `IAssemblyDoc.AddConcentricMateWithTolerance`
- `IAssemblyDoc.AddMate5`
