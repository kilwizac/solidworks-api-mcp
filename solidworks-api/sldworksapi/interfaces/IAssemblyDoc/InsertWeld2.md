---
type: method
interface: IAssemblyDoc
member: InsertWeld2
returns: void
docset: sldworksapi
deprecated: true
since_version: 2010 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.InsertWeld2

Obsolete. Do not use. Superseded by IFeatureManager::InsertCosmeticWeldBead.

## Signature

```csharp
void InsertWeld2(System.String Type, System.String Shape, System.Double TopDelta, System.Double BottomDelta, System.Double Radius, System.String Part, System.Object TopFaces, System.Object StopFace, System.Object ContactFaces)
```

## Parameters

- `Type` (System.String): Weld bead type
- `Shape` (System.String): Surface shape
- `TopDelta` (System.Double): Distance for the top surface delta, if appropriate
- `BottomDelta` (System.Double): Distance for the bottom surface delta, if appropriate
- `Radius` (System.Double): Weld radius, if appropriate
- `Part` (System.String): Path and filename for the part used for the weld; this file is created and merged into your assembly
- `TopFaces` (System.Object): Array of faces from which to measure the top surface delta
- `StopFace` (System.Object): Array of faces that define the beginning and the end of the weld bead
- `ContactFaces` (System.Object): Array of faces that are joined by the weld bead

## Remarks

For the most up-to-date list of available types and shapes, see C:\ProgramData\SolidWorks\SolidWorks 20nn\lang\english\gtol.sym.

To create a weld bead by preselecting the top, stop, and contact faces, use IAssemblyDoc::InsertWeld.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `IWeldBead`
- `IWeldmentBeadFeatureData`
