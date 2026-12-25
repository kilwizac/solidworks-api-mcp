---
type: method
interface: IModelDocExtension
member: ChangeSketchPlane
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP4
categories: [core, sketches, ui]
---

# IModelDocExtension.ChangeSketchPlane

Changes the plane used by a sketch by moving the selected sketch to the selected plane in the specified configurations.

## Signature

```csharp
System.Boolean ChangeSketchPlane(System.Int32 Config_opt, System.Object Config_names)
```

## Parameters

- `Config_opt` (System.Int32): Configurations as defined by swInConfigurationOpts_e
- `Config_names` (System.Object): Array of configuration names

## Return Value

True if the operation succeeds, false if it fails

## Remarks

Every sketch is associated with a plane (for example, a reference plane or a planar face). You must preselect the sketch and the new plane or face before using this method.

## Availability

SOLIDWORKS 2008 SP04, Revision Number 16.4

## Examples

- [Change Plane of Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Sketch_Plane_Example_VB.htm)
- [Change Plane of Sketch (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Sketch_of_Plane_Example_VBNET.htm)
- [Change Plane of Sketch (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Sketch_of_Plane_Example_CSharp.htm)

## See Also

- `IModelDocExtension.IChangeSketchPlane`
