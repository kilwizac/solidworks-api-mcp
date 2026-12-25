---
type: method
interface: IDisplayDimension
member: GetUseDocSecondArrow
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# IDisplayDimension.GetUseDocSecondArrow

Gets whether this diameter display dimension uses the document default setting for the display of the second outside arrow.

## Signature

```csharp
System.Boolean GetUseDocSecondArrow()
```

## Return Value

True if this display dimension uses the document setting, false if it uses the local setting

## Remarks

For diameter dimensions, the second outside arrow is the arrow that appears on the opposite side of the arc from the dimension text. This occurs only when the text is outside of the arc.

This method determines whether this display dimension uses the default document setting for second arrow display.

This method applies only to diameter dimensions. If you execute this method for any other types of dimensions, SOLIDWORKS returns false.

Use IDisplayDimension::SetSecondArrow to set this value.

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IDisplayDimension.ArrowSide`
- `IDisplayDimension.GetSecondArrow`
