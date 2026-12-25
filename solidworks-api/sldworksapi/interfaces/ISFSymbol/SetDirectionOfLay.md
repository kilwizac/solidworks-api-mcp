---
type: method
interface: ISFSymbol
member: SetDirectionOfLay
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [dimensions]
---

# ISFSymbol.SetDirectionOfLay

Sets the direction of lay value for this surface finish symbol.

## Signature

```csharp
System.Boolean SetDirectionOfLay(System.Int32 Direction)
```

## Parameters

- `Direction` (System.Int32): Direction of lay value as defined in swSFLaySym_e

## Return Value

True if the direction of lay value is set, false if not

## Remarks

If an invalid direction of lay value is specified, the symbol is not changed, and false is returned.

To see the model or drawing changes caused by running this method, you must redraw your window. See IModelDoc2::GraphicsRedraw2 for details.

To get the direction of lay value, use ISFSymbol::GetDirectionOfLay.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0
