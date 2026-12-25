---
type: method
interface: IConfiguration
member: GetNumberOfPartExplodeSteps
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents, parts]
---

# IConfiguration.GetNumberOfPartExplodeSteps

Gets the number of explode steps in the explode view of a multibody part.

## Signature

```csharp
System.Int32 GetNumberOfPartExplodeSteps()
```

## Return Value

Number of explode steps

## Remarks

This method is valid only for the active configuration.

Before calling this method, call IPartDoc::ShowExploded to activate the explode view of interest.

Call this method before calling IConfiguration::GetPartExplodeStep.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `IConfiguration.AddPartExplodeStep`
- `IConfiguration.GetCurrentPartExplodeViewName`
