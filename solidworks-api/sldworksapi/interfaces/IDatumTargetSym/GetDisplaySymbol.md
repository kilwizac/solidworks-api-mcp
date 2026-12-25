---
type: method
interface: IDatumTargetSym
member: GetDisplaySymbol
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [dimensions]
---

# IDatumTargetSym.GetDisplaySymbol

Gets whether the datum target symbol is displayed.

## Signature

```csharp
System.Boolean GetDisplaySymbol()
```

## Return Value

True if the datum target symbol is displayed, false if it is not

## Remarks

Use:
- IDatumTargetSym::GetDisplayTargetArea to determine whether the datum target area part of this annotation is displayed.
- IDatumTargetSym::SetDisplay to enable or disable the display of the target area or symbol.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IDatumTargetSym.GetDisplaySizeOutside`
- `IDatumTargetSym.SetDisplay`
