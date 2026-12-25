---
type: method
interface: ISketchManager
member: SetDynamicMirror
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [sketches]
---

# ISketchManager.SetDynamicMirror

Enables or disables dynamic sketch mirroring, which is the automatic mirroring of newly created sketch entities about a selected centerline.

## Signature

```csharp
System.Boolean SetDynamicMirror(System.Boolean DynamicMirror)
```

## Parameters

- `DynamicMirror` (System.Boolean): True to enable dynamic sketch mirroring, false to disable it

## Return Value

True if setting this option to succeeds, false if fails

## Remarks

If enabling dynamic sketch mirroring, then:
- a sketch must be in edit mode.
- a line segment or linear edge of a model must be selected before calling this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Dynamically Mirror Sketch Entities (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Dynamically_Mirror_Sketch_Entities_Example_VB.htm)

## See Also

- `ISketchManager.GetDynamicMirror`
