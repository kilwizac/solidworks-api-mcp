---
type: method
interface: ICustomPropertyManager
member: GetAll
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2007 SP0
categories: [documents]
---

# ICustomPropertyManager.GetAll

Obsolete. Superseded by ICustomPropertyManager::GetAll2.

## Signature

```csharp
System.Int32 GetAll(ref System.Object PropNames, ref System.Object PropTypes, ref System.Object PropValues)
```

The help page gives `PropNames`, `PropTypes` and `PropValues` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `PropNames` (System.Object): Array of the names of custom properties
- `PropTypes` (System.Object): Array of property types as defined in swCustomInfoType_e
- `PropValues` (System.Object): Array of values of custom properties

## Return Value

Number of custom properties

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ICustomPropertyManager.Get2`
- `ICustomPropertyManager.IGetAll`
- `ICustomPropertyManager.Set`
