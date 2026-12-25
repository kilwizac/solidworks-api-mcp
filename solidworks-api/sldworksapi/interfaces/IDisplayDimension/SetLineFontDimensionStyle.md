---
type: method
interface: IDisplayDimension
member: SetLineFontDimensionStyle
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [dimensions]
---

# IDisplayDimension.SetLineFontDimensionStyle

Sets the style of leader for this display dimension.

## Signature

```csharp
System.Boolean SetLineFontDimensionStyle(System.Boolean UseDoc, System.Int32 Style)
```

## Parameters

- `UseDoc` (System.Boolean):

  True uses the document setting for the leader style, false uses the setting specified
  in Style
- `Style` (System.Int32): Leader style as defined in swLineStyles_e; valid only if UseDoc = false

## Return Value

True if the leader style is set, false if not

## Remarks

After calling this method, call IModelView::GraphicsRedraw to redraw the graphics window to see your changes.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## See Also

- `IDisplayDimension.SetLineFontDimensionThickness`
