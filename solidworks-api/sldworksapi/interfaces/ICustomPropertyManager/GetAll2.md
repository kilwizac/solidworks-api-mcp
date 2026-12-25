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
System.Int32 GetAll2(out System.Object PropNames, out System.Object PropTypes, out System.Object PropValues, out System.Object Resolved)
```

## Parameters

- `PropNames` (System.Object): Array of the names of custom properties retrieved
- `PropTypes` (System.Object): Array of types of PropNames as defined in swCustomInfoType_e
- `PropValues` (System.Object): Array of evaluated values of PropNames
- `Resolved` (System.Object): Array of evaluation statuses of PropNames as defined in swCustomInfoGetResult_e

## Return Value

Number of custom properties retrieved

## Availability

SOLIDWORKS 2014 SP0 and later

## See Also

- `ICustomPropertyManager.Get5`
- `ICustomPropertyManager.Set2`
- `ICustomPropertyManager.GetNames`
- `ICustomPropertyManager.IGetNames`
- `ICustomPropertyManager.GetType2`
