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

SOLIDWORKS 2019 FCS Revision Number 27.0

## Examples

See the ICollisionDetectionManager examples.

## See Also

- `ICollisionDetectionManager.GetAssembly`
