---
type: property
interface: IDisplayDimension
member: WitnessVisibility
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
readonly: false
---

# IDisplayDimension.WitnessVisibility

Gets or sets which extension lines are visible.

## Signature

```csharp
System.Int32 WitnessVisibility {get; set;}
```

## Return Value

Extension-line visibility state as defined in swWitnessLineVisibility_e

## Remarks

After using this property, use IModelDoc2::GraphicsRedraw2 to redraw the graphics window to see your changes.

## See Also

- `IDisplayDimension.SmartWitness`
- `IDisplayDimension.MaxWitnessLineLength`
