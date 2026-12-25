---
type: method
interface: ISafeArrayUtility
member: PutUNKNOWN
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
---

# ISafeArrayUtility.PutUNKNOWN

Adds the specified UNKNOWN object to a Variant SafeArray of UNKNOWN objects.

## Signature

```csharp
void PutUNKNOWN(ref System.Object VariantArray, System.Int32 Index, System.Object Value)
```

The help page gives `VariantArray` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `VariantArray` (System.Object): Variant SafeArray of UNKNOWN objects
- `Index` (System.Int32): Index of UNKNOWN object
- `Value` (System.Object): UNKNOWN object

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ISafeArrayUtility.GetUNKNOWN`
