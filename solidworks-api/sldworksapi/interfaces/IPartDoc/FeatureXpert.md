---
type: method
interface: IPartDoc
member: FeatureXpert
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [core, features, parts, ui]
---

# IPartDoc.FeatureXpert

Executes FeatureXpert, powered by SOLIDWORKS Intelligent Feature Technology (SWIFT), in parts.

## Signature

```csharp
void FeatureXpert()
```

## Remarks

FeatureXpert works behind the scenes to resolve feature errors in constant radius fillets, neutral plane drafts, and reference planes.

You must enable the FeatureXpert system option before using this method:

```
swApp.SetUserPreferenceToggle swUserEnableAutoFix, True
```

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IFeatureManager.DraftXpertChange`
- `IFeatureManager.DraftXpertRemove`
