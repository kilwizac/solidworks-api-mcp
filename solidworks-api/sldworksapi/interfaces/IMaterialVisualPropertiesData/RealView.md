---
type: property
interface: IMaterialVisualPropertiesData
member: RealView
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
readonly: false
---

# IMaterialVisualPropertiesData.RealView

Gets or sets whether textures are displayed in RealView or Standard graphics.

## Signature

```csharp
System.Boolean RealView {get; set;}
```

## Return Value

True if textures are RealView graphics, false if Standard graphics

## Remarks

IMaterialVisualPropertiesData::AdvancedGraphics must be True to set this property.

## Availability

SOLIDWORKS 2007 SP0 and later

## Examples

- [IMaterialVisualPropertiesData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IMaterialVisualPropertiesData.html)

## See Also

- `IModelDocExtension.ViewDisplayRealView`
