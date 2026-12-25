---
type: method
interface: ICollisionDetectionManager
member: SetAssembly
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies]
---

# ICollisionDetectionManager.SetAssembly

Sets the active assembly for this collision detection manager.

## Signature

```csharp
System.Int32 SetAssembly(System.Object OwnerAssem)
```

## Parameters

- `OwnerAssem` (System.Object): IAssemblyDoc

## Return Value

Error code as defined in swCollisionManagerSetAssemblyErrors_e

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [ICollisionDetectionManager](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICollisionDetectionManager.html)

## See Also

- `ICollisionDetectionManager.GetAssembly`
