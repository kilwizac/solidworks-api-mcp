---
type: method
interface: IDisplayDimension
member: AutoJogOrdinate
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [dimensions]
---

# IDisplayDimension.AutoJogOrdinate

Sets the auto-jog for this ordinate dimension.

## Signature

```csharp
System.Boolean AutoJogOrdinate()
```

## Return Value

True if the auto-jog was successful, false if not

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IDrawingDoc.CreateOrdinateDim4`
- `IDrawingDoc.InsertHorizontalOrdinate`
- `IDrawingDoc.InsertOrdinate`
- `IDrawingDoc.InsertVerticalOrdinate`
- `IModelDocExtension.AddOrdinateDimension`
- `IDisplayDimension.Jogged`
- `IDisplayDimension.GetOrdinateDimensionArrowSize`
- `IDisplayDimension.SetOrdinateDimensionArrowSize`
- `IDisplayDimension.DisplayAsChain`
- `IDisplayDimension.Elevation`
- `IDisplayDimension.EndSymbol`
- `IDisplayDimension.GridBubble`
