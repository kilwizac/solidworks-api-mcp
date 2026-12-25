---
type: method
interface: ISFSymbol
member: GetArrowHeadCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# ISFSymbol.GetArrowHeadCount

Gets the number of arrow heads in the surface finish symbol.

## Signature

```csharp
System.Int32 GetArrowHeadCount()
```

## Return Value

Number of arrow heads

## Remarks

Call this method before calling ISFSymbol::GetArrowHeadAtIndex and ISFSymbol::IGetArrowHeadAtIndex to find out the number of arrow heads for this surface finish symbol.

## See Also

- `ISFSymbol.GetArrowHeadInfo`
- `ISFSymbol.IGetArrowHeadInfo`
