---
type: method
interface: ISafeArrayUtility
member: GetBstr
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
---

# ISafeArrayUtility.GetBstr

Gets the specified BSTR in a Variant SafeArray of BSTRs.

## Signature

```csharp
System.String GetBstr(System.Object VariantArray, System.Int32 Index)
```

## Parameters

- `VariantArray` (System.Object): Variant SafeArray of BSTRs
- `Index` (System.Int32): Index of BSTR

## Return Value

BSTR

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Get Names of Configurations Using Variant (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/ConfigurationTraversalCPP.htm)

## See Also

- `ISafeArrayUtility.PutBstr`
