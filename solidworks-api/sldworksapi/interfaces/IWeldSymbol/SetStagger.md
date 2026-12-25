---
type: method
interface: IWeldSymbol
member: SetStagger
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# IWeldSymbol.SetStagger

Sets the stagger property of this weld symbol.

## Signature

```csharp
System.Boolean SetStagger(System.Boolean Stagger)
```

## Parameters

- `Stagger` (System.Boolean): True if this is a stagger weld, false if not

## Return Value

True if the stagger weld setting is set successfully, false if not

## Remarks

To retrieve the stagger property of a weld symbol, use IWeldSymbol::GetStagger.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

See the IWeldSymbol examples.
