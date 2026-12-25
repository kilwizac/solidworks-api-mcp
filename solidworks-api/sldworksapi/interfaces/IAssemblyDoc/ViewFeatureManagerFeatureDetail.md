---
type: method
interface: IAssemblyDoc
member: ViewFeatureManagerFeatureDetail
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [assemblies, core, features, ui]
---

# IAssemblyDoc.ViewFeatureManagerFeatureDetail

Obsolete. Superseded by IFeatureManager::ShowFeatureDetails.

## Signature

```csharp
void ViewFeatureManagerFeatureDetail(System.Boolean Detail)
```

## Parameters

- `Detail` (System.Boolean): True to show feature detail, false to hide it

## Remarks

This method affects the FeatureManager design tree view of the current configuration of the assembly. It does not affect other configurations.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IAssemblyDoc.ViewFeatureManagerByDependencies`
- `IAssemblyDoc.ViewFeatureManagerByFeatures`
