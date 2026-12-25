---
type: property
interface: IDisplayDimension
member: Inspection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
readonly: false
---

# IDisplayDimension.Inspection

Gets or sets whether a display dimension above the dimension line is displayed as an inspection dimension.

## Signature

```csharp
System.Boolean Inspection {get; set;}
```

## Return Value

True if the display dimension above the dimension line is displayed as an inspection dimension, false if not

## Remarks

An inspection dimension is contained within an oval.

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IDisplayDimension.GetText`
- `IDisplayDimension.SetText`
- `IDisplayDimension.LowerInspection`
