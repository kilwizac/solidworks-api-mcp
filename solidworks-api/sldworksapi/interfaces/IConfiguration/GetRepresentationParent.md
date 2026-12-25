---
type: method
interface: IConfiguration
member: GetRepresentationParent
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2020 SP3.1
categories: [documents]
---

# IConfiguration.GetRepresentationParent

Gets the Physical Product represented by this configuration.

## Signature

```csharp
System.String GetRepresentationParent()
```

## Return Value

Physical Product/Family member name

## Remarks

This method is valid only:
- For SOLIDWORKS Design connected to the 3DEXPERIENCE platform

- and -

- If IConfiguration::Get3DExperienceType is not 0

## Availability

SOLIDWORKS 2020 SP3.1, Revision Number 28.3.1
