---
type: method
interface: IConfiguration
member: IsDefeature
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [documents]
---

# IConfiguration.IsDefeature

Gets whether this configuration is a defeature configuration.

## Signature

```csharp
System.Boolean IsDefeature()
```

## Return Value

True if this configuration is a defeature configuration, false if not

## Remarks

A defeature configuration is a type of derived configuration. After using the Defeature tool to remove details from assemblies, multibody parts, and single-body parts, you can save the less-detailed model as a configuration and maintain references to the original part or assembly.

For more information see the SOLIDWORKS Design user-interface help > Assemblies > Other Assembly Techniques > Defeature topic.

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31

## See Also

- `IConfiguration.IsDerived`
