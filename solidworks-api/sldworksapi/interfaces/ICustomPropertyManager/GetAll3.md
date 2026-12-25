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
System.Int32 GetAll3(out System.Object PropNames, out System.Object PropTypes, out System.Object PropValues, out System.Object Resolved, out System.Object PropLink)
```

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

SOLIDWORKS 2018 SP0 and later

## Examples

- [ICustomPropertyManager](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICustomPropertyManager.html)

## See Also

- `ICustomPropertyManager.Get6`
- `ICustomPropertyManager.Set2`
- `ICustomPropertyManager.GetNames`
- `ICustomPropertyManager.GetType2`
