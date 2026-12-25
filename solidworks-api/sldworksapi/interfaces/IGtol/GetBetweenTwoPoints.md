---
type: method
interface: IGtol
member: GetBetweenTwoPoints
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1998Plus
categories: [dimensions]
---

# IGtol.GetBetweenTwoPoints

Gets whether the between two points symbol is being used.

## Signature

```csharp
System.Boolean GetBetweenTwoPoints()
```

## Return Value

True if using the between two points symbol, false if not

## Remarks

Use

- IGtol::GetBetweenTwoPointsText to get the text that is used with this symbol.
- IGtol::SetBetweenTwoPoints to enable this symbol and its texts.

## Availability

SOLIDWORKS 98Plus, datecode 1998319

## See Also

- `IGtol.GetBetweenTwoPointsText`
- `IGtol.SetBetweenTwoPoints`
