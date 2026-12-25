---
type: property
interface: ISketchHatch
member: LayerOverride
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [sketches]
readonly: false
---

# ISketchHatch.LayerOverride

Gets or sets whether the sketch hatch has properties that override the default properties of the layer.

## Signature

```csharp
System.Int32 LayerOverride {get; set;}
```

## Return Value

Properties that have been overridden or should be overridden as defined in swLayerOverride_e (see Remarks)

## Remarks

Only drawing documents support layers.

Sketch hatches can be created on a layer that has specific visual properties. By default, the sketch hatches take on the visual properties defined by the layer. However, for specific sketch hatches, these visual properties can be overridden (see ISketchHatch::Color). This property gets or sets whether the default visual properties of the layer should be used by this sketch hatch.

When the sketch hatch is not on any layer, the value this property returns is undefined. You can use the ISketchHatch::Layer property to determine the name of the layer, if any, that this sketch hatch is on. If an empty string is returned by the ISketchHatch::Layer property, then this property is not used.

Sketch hatches currently support only the color visual property. Therefore, the only bit value that will currently be used by this function would be 0x1 which indicates a color override. If this property returns 0x1, this indicates that the color of this sketch hatch has been specifically set by the user and may not match the default color value associated with this sketch hatch's layer. If you pass 0 to this property, then you are indicating that the color should be reset to use the default color associated with this item's layer.

## Availability

SOLIDWORKS 2000 SP0 and later

## Examples

- [ISketchHatch](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISketchHatch.html)
- [Override Layer Color for Area Hatch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Override_Layer_Color_for_Area_Hatch_Example_VB.htm)
