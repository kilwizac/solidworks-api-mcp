---
type: method
interface: IDisplayDimension
member: GetUseDocArrowHeadStyle
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# IDisplayDimension.GetUseDocArrowHeadStyle

Gets whether this display dimension uses the document default setting for dimension arrowhead style.

## Signature

```csharp
System.Boolean GetUseDocArrowHeadStyle()
```

## Return Value

True if this display dimension uses the document setting, false if it uses the local display dimension setting

## Remarks

The arrowhead style for a display dimension is controlled by a value stored in one of two places: on the owning document or on the individual display dimension. This method gets the setting that indicates which setting is currently in use.

Use IDisplayDimension::SetArrowHeadStyle2 to set this value.

## Availability

SOLIDWORKS 1999 and later

## See Also

- `IDisplayDimension.GetArrowHeadStyle2`
