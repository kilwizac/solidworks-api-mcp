---
type: method
interface: IMoveFaceFeatureData
member: ISetTriadTranslationParameters
returns: void
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features, geometry]
---

# IMoveFaceFeatureData.ISetTriadTranslationParameters

Sets the translation parameters for this Move Face feature.

## Signature

```csharp
void ISetTriadTranslationParameters(ref System.Double TranslationParameters)
```

## Parameters

- `TranslationParameters` (System.Double):

  - in-process, unmanaged C++: pointer to an array of three doubles for the X, Y, and Z translation parameters
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `IMoveFaceFeatureData.IGetTriadTranslationParameters`
- `IMoveFaceFeatureData.TriadTranslationParameters`
