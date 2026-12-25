---
type: property
interface: IDisplayDimension
member: SmartWitness
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
readonly: false
---

# IDisplayDimension.SmartWitness

Gets or sets the smart display of extension lines.

## Signature

```csharp
System.Boolean SmartWitness {get; set;}
```

## Return Value

True uses extension line smart display, false does not

## Remarks

After using this property, use IModelDoc2::GraphicsRedraw2 to redraw the graphics window to see your changes.

## Examples

- [Get Display Dimension Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_Dimension_Properties_Example_VB.htm)

## See Also

- `IDisplayDimension.MaxWitnessLineLength`
- `IDisplayDimension.WitnessVisibility`
