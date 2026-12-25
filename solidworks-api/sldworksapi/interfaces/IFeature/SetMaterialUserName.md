---
type: method
interface: IFeature
member: SetMaterialUserName
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features, ui]
---

# IFeature.SetMaterialUserName

Sets the material user name for this feature, which is visible to the user.

## Signature

```csharp
System.Boolean SetMaterialUserName(System.String Name)
```

## Parameters

- `Name` (System.String): Material user name property for this feature

## Return Value

True if the material user name was set successfully, false if not

## See Also

- `IFeature.GetMaterialUserName`
- `IFeature.GetMaterialIdName`
- `IFeature.SetMaterialIdName`
