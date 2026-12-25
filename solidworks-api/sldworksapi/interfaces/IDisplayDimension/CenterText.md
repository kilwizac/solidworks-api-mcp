---
type: property
interface: IDisplayDimension
member: CenterText
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
readonly: false
---

# IDisplayDimension.CenterText

Gets or sets whether the text of this display dimension should be automatically centered.

## Signature

```csharp
System.Boolean CenterText {get; set;}
```

## Return Value

True centers the text, false does not center the text

## Remarks

Dimension text must be positioned somewhere between the two dimensioned points in order to be centered.

| In a... | The two points are the... |
|---|---|
| linear dimension | the end points of the dimension |
| diameter dimension | the end points of the dimension line lying on the arc. |
| radius dimension | the center point and the dimension line end point lying on the arc |

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IDisplayDimension.SetText`
- `IDisplayDimension.GetText`
