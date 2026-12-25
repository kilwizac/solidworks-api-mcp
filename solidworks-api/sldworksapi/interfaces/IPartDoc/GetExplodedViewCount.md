---
type: method
interface: IPartDoc
member: GetExplodedViewCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [core, parts, ui]
---

# IPartDoc.GetExplodedViewCount

Gets the number of explode views in the specified configuration of this multibody part.

## Signature

```csharp
System.Int32 GetExplodedViewCount(System.String ConfigurationName)
```

## Parameters

- `ConfigurationName` (System.String): Name of the configuration

## Return Value

Number of explode views in the specified configuration

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `IPartDoc.ShowExploded`
- `IPartDoc.GetExplodedViewNames`
- `IPartDoc.GetExplodedViewConfigurationName`
- `IPartDoc.CreateExplodedView`
