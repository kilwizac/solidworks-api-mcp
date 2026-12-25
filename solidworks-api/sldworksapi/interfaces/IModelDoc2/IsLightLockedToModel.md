---
type: method
interface: IModelDoc2
member: IsLightLockedToModel
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.IsLightLockedToModel

Gets whether the specified light is fixed.

## Signature

```csharp
System.Boolean IsLightLockedToModel(System.Int32 LightId)
```

## Parameters

- `LightId` (System.Int32): Light ID

## Return Value

True if the light is fixed, false otherwise

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.GetLightSourceIdFromName`
- `IModelDoc2.LockLightToModel`
