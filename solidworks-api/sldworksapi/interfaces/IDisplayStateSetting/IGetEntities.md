---
type: method
interface: IDisplayStateSetting
member: IGetEntities
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [ui]
---

# IDisplayStateSetting.IGetEntities

Gets the entities for this display state setting.

## Signature

```csharp
System.Object IGetEntities(System.Int32 EntityCount)
```

## Parameters

- `EntityCount` (System.Int32): Number of entities

## Return Value

- in-process, unmanaged C++: Pointer to an array entities
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IDisplayStateSetting::GetEntityCount to populate EntityCount.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## See Also

- `IDisplayStateSetting.Entities`
- `IDisplayStateSetting.ISetEntities`
