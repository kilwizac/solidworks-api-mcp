---
type: method
interface: ISFSymbol
member: GetArcCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# ISFSymbol.GetArcCount

Gets the number of arcs in this surface finish symbol.

## Signature

```csharp
System.Int32 GetArcCount()
```

## Return Value

Number of arcs

## Remarks

Call this method before calling ISFSymbol::GetArcAtIndex and ISFSymbol::IGetArcAtIndex to find out the number of arcs in this surface finish symbol.
