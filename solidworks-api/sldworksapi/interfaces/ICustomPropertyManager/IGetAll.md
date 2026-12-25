---
type: method
interface: ICustomPropertyManager
member: IGetAll
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents]
---

# ICustomPropertyManager.IGetAll

Gets all of the custom properties for this configuration.

## Signature

```csharp
void IGetAll(System.Int32 Count, ref System.String PropNames, ref System.Int32 PropTypes, ref System.String PropValues)
```

The help page gives `PropNames`, `PropTypes` and `PropValues` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Count` (System.Int32): Number of custom properties
- `PropNames` (System.String): Array of the names of custom properties
- `PropTypes` (System.Int32): Array of property types as defined in swCustomInfoType_e
- `PropValues` (System.String): Array of values of custom properties

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ICustomPropertyManager.Get2`
- `ICustomPropertyManager.GetAll`
