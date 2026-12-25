---
type: method
interface: ICustomPropertyManager
member: GetAll2
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2014 SP0
categories: [documents]
---

# ICustomPropertyManager.GetAll2

Obsolete. Superseded by ICustomPropertyManager::GetAll3.

## Signature

```csharp
System.Int32 GetAll2(ref System.Object PropNames, ref System.Object PropTypes, ref System.Object PropValues, ref System.Object Resolved)
```

The help page gives `PropNames`, `PropTypes`, `PropValues` and `Resolved` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `PropNames` (System.Object): Array of the names of custom properties retrieved
- `PropTypes` (System.Object): Array of types of PropNames as defined in swCustomInfoType_e
- `PropValues` (System.Object): Array of evaluated values of PropNames
- `Resolved` (System.Object): Array of evaluation statuses of PropNames as defined in swCustomInfoGetResult_e

## Return Value

Number of custom properties retrieved

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## See Also

- `ICustomPropertyManager.Get5`
- `ICustomPropertyManager.Set2`
- `ICustomPropertyManager.GetNames`
- `ICustomPropertyManager.IGetNames`
- `ICustomPropertyManager.GetType2`
