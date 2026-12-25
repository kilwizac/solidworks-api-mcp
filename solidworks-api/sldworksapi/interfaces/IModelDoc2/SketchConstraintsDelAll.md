---
type: method
interface: IModelDoc2
member: SketchConstraintsDelAll
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, sketches, ui]
---

# IModelDoc2.SketchConstraintsDelAll

Deletes all of the constraints on the currently selected sketch segment.

## Signature

```csharp
void SketchConstraintsDelAll()
```

## Remarks

Only the constraints on the currently selected sketch segment are deleted. If two or more sketch segments are selected, this method has no effect.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Delete All Constraints in Selected Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_All_Constraints_in_Selected_Sketch_Example_VB.htm)

## See Also

- `IModelDoc2.SketchAddConstraints`
- `IModelDoc2.SketchConstrainCoincident`
- `IModelDoc2.SketchConstrainConcentric`
- `IModelDoc2.SketchConstrainParallel`
- `IModelDoc2.SketchConstrainPerp`
- `IModelDoc2.SketchConstraintsDel`
- `IModelDoc2.SketchConstrainTangent`
- `IModelDoc2.SkToolsAutoConstr`
