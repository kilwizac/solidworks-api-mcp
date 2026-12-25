---
type: method
interface: ISafeArrayUtility
member: PutDispatch
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
---

# ISafeArrayUtility.PutDispatch

Adds the specified Dispatch object to a Variant SafeArray of Dispatch objects.

## Signature

```csharp
void PutDispatch(ref System.Object VariantArray, System.Int32 Index, System.Object Value)
```

The help page gives `VariantArray` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `VariantArray` (System.Object): Variant SafeArray of Dispatch objects
- `Index` (System.Int32): Index of Dispatch object
- `Value` (System.Object): Dispatch object

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ISafeArrayUtility.GetDispatch`
