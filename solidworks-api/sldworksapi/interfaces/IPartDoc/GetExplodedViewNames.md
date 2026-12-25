---
type: method
interface: IPartDoc
member: GetExplodedViewNames
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [core, parts, ui]
---

# IPartDoc.GetExplodedViewNames

Gets the names of all the explode views in the specified configuration of this multibody part.

## Signature

```csharp
System.Object GetExplodedViewNames(System.String ConfigurationName)
```

## Parameters

- `ConfigurationName` (System.String): Name of the configuration

## Return Value

Array of strings of the names of the explode views for ConfigurationName

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IPartExplodeStep](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPartExplodeStep.html)

## See Also

- `IPartDoc.GetExplodedViewConfigurationName`
- `IPartDoc.ShowExploded`
