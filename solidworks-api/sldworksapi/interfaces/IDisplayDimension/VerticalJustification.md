---
type: property
interface: IDisplayDimension
member: VerticalJustification
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
readonly: false
---

# IDisplayDimension.VerticalJustification

Gets the dimension text's vertical justification.

## Signature

```csharp
System.Int32 VerticalJustification {get; set;}
```

## Return Value

Vertical justification as defined in swVerticalJustification_e

## Remarks

After using this property, use IModelDoc2::GraphicsRedraw2 to redraw the graphics window to see your changes.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IDisplayDimension.HorizontalJustification`
- `IDisplayDimension.AddDisplayText`
- `IDisplayDimension.IAddDisplayText`
