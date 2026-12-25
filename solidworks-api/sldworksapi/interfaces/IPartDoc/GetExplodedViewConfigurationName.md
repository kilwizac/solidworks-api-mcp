---
type: method
interface: IPartDoc
member: GetExplodedViewConfigurationName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [core, parts, ui]
---

# IPartDoc.GetExplodedViewConfigurationName

Gets the name of the configuration for the specified explode view of this multibody part.

## Signature

```csharp
System.String GetExplodedViewConfigurationName(System.String ExplodedViewName)
```

## Parameters

- `ExplodedViewName` (System.String): Name of the explode view whose configuration to get

## Return Value

Name of the configuration for ExplodedViewName

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## Examples

See the IPartExplodeStep example.

## See Also

- `IPartDoc.GetExplodedViewNames`
- `IPartDoc.ShowExploded`
