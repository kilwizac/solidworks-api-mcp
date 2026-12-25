---
type: property
interface: ISketchHatch
member: Layer
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [sketches]
readonly: false
---

# ISketchHatch.Layer

Gets or sets the layer used by this sketch hatch.

## Signature

```csharp
System.String Layer {get; set;}
```

## Return Value

Name of the layer for this sketch hatch

## Remarks

In drawing documents, sketch hatches can be created on a specific layer. Only drawing documents support layers.

The return value can be an empty string because an old document may not contain layers. This can also occur if sketch hatches have been generated in a new document in which layers have not been defined.

## Availability

SOLIDWORKS 2000 SP0 and later

## Examples

- [ISketchHatch](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISketchHatch.html)
- [Override Layer Color for Area Hatch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Override_Layer_Color_for_Area_Hatch_Example_VB.htm)

## See Also

- `ISketchHatch.LayerOverride`
