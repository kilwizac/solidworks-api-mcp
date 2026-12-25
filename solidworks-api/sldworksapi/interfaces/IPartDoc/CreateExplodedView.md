---
type: method
interface: IPartDoc
member: CreateExplodedView
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [core, parts, ui]
---

# IPartDoc.CreateExplodedView

Creates an explode view of this multibody part.

## Signature

```csharp
System.Boolean CreateExplodedView()
```

## Return Value

True if the explode view is successfully created, false if not

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IPartExplodeStep](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPartExplodeStep.html)

## See Also

- `IConfiguration.AddPartExplodeStep`
- `IConfiguration.GetPartExplodeStep`
- `IPartDoc.GetExplodedViewNames`
- `IPartDoc.GetExplodedViewConfigurationName`
- `IPartDoc.ShowExploded`
- `IPartDoc.GetExplodedViewCount`
- `IPartExplodeStep`
