---
type: method
interface: ISafeArrayUtility
member: GetDispatch
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
---

# ISafeArrayUtility.GetDispatch

Gets the specified Dispatch object in a Variant SafeArray of Dispatch objects.

## Signature

```csharp
System.Object GetDispatch(System.Object VariantArray, System.Int32 Index)
```

## Parameters

- `VariantArray` (System.Object): Variant SafeArray of Dispatch objects
- `Index` (System.Int32): Index of Dispatch object

## Return Value

Dispatch object

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Get Scale Factor of Each Model View (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Scale_of_Each_Model_View_Example_CPlusPlus_COM.htm)

## See Also

- `ISafeArrayUtility.PutDispatch`
