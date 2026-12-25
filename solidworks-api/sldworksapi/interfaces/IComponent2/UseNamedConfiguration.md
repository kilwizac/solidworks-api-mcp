---
type: property
interface: IComponent2
member: UseNamedConfiguration
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [assemblies]
readonly: true
---

# IComponent2.UseNamedConfiguration

Gets whether a specified configuration or the in-use/last active configuration is used.

## Signature

```csharp
System.Boolean UseNamedConfiguration {get;}
```

## Return Value

True if a configuration is specified and used, false if the in-use/last active configuration is used

## Remarks

Use IAssemblyDoc::CompConfigProperties4 to set this property.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0
