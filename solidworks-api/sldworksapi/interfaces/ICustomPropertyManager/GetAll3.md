---
type: method
interface: ICustomPropertyManager
member: GetAll3
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [documents]
---

# ICustomPropertyManager.GetAll3

Gets all of the custom properties for this configuration.

## Signature

```csharp
System.Int32 GetAll3(ref System.Object PropNames, ref System.Object PropTypes, ref System.Object PropValues, ref System.Object Resolved, ref System.Object PropLink)
```

The help page gives `PropLink`, `PropNames`, `PropTypes`, `PropValues` and `Resolved` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `PropNames` (System.Object): Array of the names of custom properties retrieved
- `PropTypes` (System.Object): Array of types of PropNames as defined in swCustomInfoType_e
- `PropValues` (System.Object): Array of evaluated values of PropNames
- `Resolved` (System.Object): Array of evaluation statuses of PropNames as defined in swCustomInfoGetResult_e
- `PropLink` (System.Object):

  Array of integers indicating whether PropNames are linked to their parent parts:

  1 = link

  0 = no link

## Return Value

Number of custom properties returned

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

See the Get Custom Properties for Configuration examples in ICustomPropertyManager.

## See Also

- `ICustomPropertyManager.Get6`
- `ICustomPropertyManager.Set2`
- `ICustomPropertyManager.GetNames`
- `ICustomPropertyManager.GetType2`
